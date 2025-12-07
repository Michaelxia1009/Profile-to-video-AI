import json
import os
from typing import List, Dict, Any
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_community.vectorstores import FAISS
from langchain.text_splitter import CharacterTextSplitter
from langchain.schema import SystemMessage, HumanMessage, AIMessage
from langchain.chains import ConversationalRetrievalChain
from langchain.memory import ConversationBufferMemory

# Load Knowledge Base Path
TIPS_FILE = os.path.join(os.path.dirname(__file__), "../data/video_tips.json")

class ChatService:
    def __init__(self):
        self.vectorstore = None
        self.chain = None
        self._initialize_rag()

    def _load_documents(self) -> List[str]:
        documents = []
        project_root = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../"))
        
        exclude_dirs = {'venv', 'node_modules', '.git', '__pycache__', 'dist', 'build', 'coverage', '.idea', '.vscode'}
        include_exts = {'.py', '.tsx', '.ts', '.js', '.md', '.json', '.css', '.html'}
        
        print(f"Scanning project files in: {project_root}")
        
        text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=200)

        for root, dirs, files in os.walk(project_root):
            # Modify dirs in-place to skip excluded directories
            dirs[:] = [d for d in dirs if d not in exclude_dirs]
            
            for file in files:
                ext = os.path.splitext(file)[1]
                if ext in include_exts:
                    file_path = os.path.join(root, file)
                    # Skip large files or binaries (simple check)
                    if os.path.getsize(file_path) > 100 * 1024: # Skip > 100KB
                        continue
                        
                    try:
                        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                            content = f.read()
                            
                            # Add file metadata to content for better context
                            rel_path = os.path.relpath(file_path, project_root)
                            file_context = f"File: {rel_path}\n\n{content}"
                            
                            # Split and add
                            chunks = text_splitter.split_text(file_context)
                            documents.extend(chunks)
                    except Exception as e:
                        print(f"Error reading {file_path}: {e}")
        
        print(f"Loaded {len(documents)} chunks from project codebase.")
        return documents

    def _initialize_rag(self):
        print("Initializing LangChain RAG with Project Codebase...")
        
        # 1. Load Documents
        docs = self._load_documents()
        if not docs:
            print("No documents found.")
            return

        # 2. Create Embeddings & VectorStore
        embeddings = OpenAIEmbeddings()
        self.vectorstore = FAISS.from_texts(docs, embeddings)
        
        # 3. Setup LLM
        # llm = ChatOpenAI(temperature=0.7, model_name="gpt-4o")
        pass

    def chat(self, messages: List[Dict[str, str]]) -> str:
        if not self.vectorstore:
            return "I'm sorry, I haven't initialized my knowledge base yet."

        # Extract the latest user message
        user_message = messages[-1]["content"]
        
        # 1. Retrieve relevant docs
        retriever = self.vectorstore.as_retriever(search_kwargs={"k": 3})
        docs = retriever.get_relevant_documents(user_message)
        context = "\n".join([d.page_content for d in docs])
        
        # 2. Construct Prompt with Context and History
        system_prompt = """You are the expert AI assistant for Profile2Video AI, a web application that transforms static profiles into engaging video introductions.

APP CONTEXT:
- Profile2Video AI allows users to generate videos for LinkedIn (Professional), Instagram (Casual/High Energy), and Hinge (Dating/Flirty).
- Users input their profile details (Job title, Hobbies, etc.) and upload a photo.
- The app generates a custom script, synthesizes a voiceover (using ElevenLabs), and animates the photo (using Replicate/SadTalker) to create a talking-head video.
- Users can download the final video.

YOUR ROLE:
- Guide users on how to use the app.
- Provide expert tips on taking good photos for the best AI animation results (front-facing, good lighting).
- Advise on what content to include in their profile fields for the best scripts.
- Use the provided RAG Context to answer specific video production questions (lighting, framing, etc.).
- If a user asks about the app's tech stack, you can mention it uses OpenAI, LangChain, and Cloudflare.

STYLE:
- Be helpful, enthusiastic, and concise.
- If the context doesn't have the answer, use your general knowledge but prioritize the App Context above."""

        if context:
            system_prompt += f"\n\nContext from Knowledge Base:\n{context}"

        # Convert dict messages to LangChain schema
        lc_messages = [SystemMessage(content=system_prompt)]
        
        for msg in messages:
            if msg["role"] == "user":
                lc_messages.append(HumanMessage(content=msg["content"]))
            elif msg["role"] == "assistant":
                lc_messages.append(AIMessage(content=msg["content"]))
        
        # 3. Generate Response
        llm = ChatOpenAI(temperature=0.7, model_name="gpt-4o")
        response = llm.invoke(lc_messages)
        
        return response.content

chat_service = ChatService()
