import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetConversationsQuery, useGetMessagesQuery, useSendMessageMutation, useMarkAsReadMutation } from "@/store/chat/api/chatApi";
import { useGetProductByIdQuery } from "@/store/products/api/productApi";
import { useAppSelector } from "@/hooks";
import { MediaModal } from "@/features/products/components/MediaModal";
import { ChatWindow } from "@/features/chat/components/ChatWindow";
import { ChatSidebar } from "@/features/chat/components/ChatSidebar";


const Chat = () => {
  const { productId, userId } = useParams<{ productId: string; userId: string }>(); 
  const navigate = useNavigate();
  const currentUser = useAppSelector((state) => state.auth.user);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [chatFilter, setChatFilter] = useState<'all' | 'buying' | 'selling'>('all');
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);

  const { data: conversations } = useGetConversationsQuery(undefined, { pollingInterval: 3000 });
  const { data: messages } = useGetMessagesQuery(
    { productId: Number(productId), userId: Number(userId) }, 
    { skip: !productId || !userId, pollingInterval: 3000 }
  );
  const { data: currentProduct } = useGetProductByIdQuery(Number(productId), { skip: !productId });

  const [sendMessage, { isLoading: isSending }] = useSendMessageMutation();
  const [markAsRead] = useMarkAsReadMutation();

  useEffect(() => {
    if (productId && userId) {
      markAsRead({ product_id: Number(productId), sender_id: Number(userId) });
    }
  }, [productId, userId, messages?.length, markAsRead]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string, files: File[]) => {
    if (!productId || !userId) return;

    const formData = new FormData();
    formData.append("product_id", productId);
    formData.append("receiver_id", userId);
    if (text.trim()) formData.append("message", text);
    
    // Append each file to the attachments[] array
    if (files && files.length > 0) {
      files.forEach((file) => {
        formData.append("attachments[]", file); 
      });
    }

    try {
      await sendMessage(formData).unwrap();
      scrollToBottom();
    } catch (err) {
      console.error("Failed to send message:", err);
    }
  };

  const activeChatDetails = conversations?.find(
    c => c.product.id === Number(productId) && c.other_user.id === Number(userId)
  );

  const isChatActive = !!(productId && userId);

  const filteredConversations = conversations?.filter(conv => {
    const matchesTab = chatFilter === 'all' || conv.role === chatFilter;
    const searchLower = searchQuery.toLowerCase();
    const firstName = conv.other_user.first_name || "";
    const lastName = conv.other_user.last_name || "";
    const fullName = `${firstName} ${lastName}`.toLowerCase();

    const matchesSearch = 
      conv.product.product_name.toLowerCase().includes(searchLower) ||
      fullName.includes(searchLower); 

    return matchesTab && matchesSearch;
  });

  return (
    <div className="h-screen overflow-hidden flex pt-10 sm:pt-20 px-4 sm:px-6 pb-6">
      <div className="mx-auto w-full max-w-6xl flex h-full rounded-2xl sm:rounded-3xl border border-white/10 bg-white/5 shadow-2xl overflow-hidden backdrop-blur-xl">
        
        <ChatSidebar
          isChatActive={isChatActive}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          chatFilter={chatFilter}
          setChatFilter={setChatFilter}
          filteredConversations={filteredConversations || []}
          productId={productId}
          userId={userId}
          onConversationClick={(pId, uId) => navigate(`/chat/${pId}/${uId}`)}
        />

        <ChatWindow 
          isChatActive={isChatActive}
          currentProduct={currentProduct}
          activeChatDetails={activeChatDetails}
          messages={messages || []}
          currentUser={currentUser}
          isSending={isSending}
          onSend={handleSend}
          onBackClick={() => navigate('/chat')}
          onMediaClick={(url) => setSelectedMedia(url)}
          messagesEndRef={messagesEndRef}
          scrollToBottom={scrollToBottom}
        />

      </div>

      {selectedMedia && (
        <MediaModal
          urls={[`http://127.0.0.1:8000/storage/${selectedMedia}`]} 
          onClose={() => setSelectedMedia(null)} 
        />
      )}
    </div>
  );
};

export default Chat;