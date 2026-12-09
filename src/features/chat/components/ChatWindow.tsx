import { ChatInput } from "./ChatInput";
import { ChatMessageBubble } from "./ChatMessageBubble";

interface ChatWindowProps {
  isChatActive: boolean | "" | undefined;
  currentProduct: any;
  activeChatDetails: any;
  messages: any[];
  currentUser: any;
  isSending: boolean;
  onSend: (text: string, file: File | null) => Promise<void>;
  onBackClick: () => void;
  onMediaClick: (url: string) => void;
  messagesEndRef: React.RefObject<HTMLDivElement>;
  scrollToBottom: () => void;
}

export const ChatWindow = ({
  isChatActive,
  currentProduct,
  activeChatDetails,
  messages,
  currentUser,
  isSending,
  onSend,
  onBackClick,
  onMediaClick,
  messagesEndRef,
  scrollToBottom,
}: ChatWindowProps) => {
  return (
    <div className={`h-full w-full md:w-[60%] bg-slate-900/20 ${!isChatActive ? 'hidden md:flex flex-col items-center justify-center' : 'grid grid-rows-[auto_1fr_auto]'}`}>
      {isChatActive ? (
        <>
          {/* HEADER */}
          <div className="p-4 sm:p-5 border-b border-white/10 bg-slate-900/40 flex items-center gap-4">
            <button onClick={onBackClick} className="md:hidden flex items-center justify-center rounded-full w-8 h-8 hover:bg-white/10 text-emerald-400 transition">&larr;</button>
            <div className="flex-grow flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg md:text-xl lg:text-2xl text-emerald-400">{currentProduct?.product_name || "Loading Product..."}</h3>
                <p className="text-sm md:text-base text-slate-300">Chatting with: {activeChatDetails?.other_user.first_name || "User"}</p>
              </div>
              {currentProduct && (
                <div className="text-right hidden sm:block">
                  <p className="text-sm md:text-base font-semibold"><b>₹</b>{currentProduct.price} / kg</p>
                  <p className="text-xs md:text-sm text-slate-400">{currentProduct.quantity} kg available</p>
                </div>
              )}
            </div>
          </div>

          {/* MESSAGES */}
          <div className="overflow-y-auto no-scrollbar p-4 sm:p-6 space-y-4">
            {messages?.length === 0 && (
               <div className="text-center text-slate-400 mt-10 text-sm md:text-base">Start the conversation about this product!</div>
            )}
            
            {messages?.map((msg) => (
              <ChatMessageBubble 
                key={msg.id} 
                message={msg} 
                isMine={msg.sender_id === currentUser?.id} 
                onMediaLoad={scrollToBottom} 
                onMediaClick={onMediaClick}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* INPUT */}
          <ChatInput onSend={onSend} isLoading={isSending} />
        </>
      ) : (
        /* EMPTY STATE */
        <div className="text-center px-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 md:w-24 md:h-24 mx-auto mb-4 md:mb-6 text-slate-600">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
          </svg>
          <p className="text-slate-400 text-sm md:text-lg">Select a conversation to view details.</p>
        </div>
      )}
    </div>
  );
};





