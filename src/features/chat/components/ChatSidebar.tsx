import { Link } from "react-router-dom";
import { SearchInput } from "@/components/SearchInput";

interface ChatSidebarProps {
  isChatActive: boolean | "" | undefined;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  chatFilter: 'all' | 'buying' | 'selling';
  setChatFilter: (filter: 'all' | 'buying' | 'selling') => void;
  filteredConversations: any[];
  productId: string | undefined;
  userId: string | undefined;
  onConversationClick: (productId: number, userId: number) => void;
}

export const ChatSidebar = ({
  isChatActive,
  searchQuery,
  setSearchQuery,
  chatFilter,
  setChatFilter,
  filteredConversations,
  productId,
  userId,
  onConversationClick,
}: ChatSidebarProps) => {
  return (
    <div className={`flex-col border-white/10 bg-slate-900/50 w-full md:w-[40%] md:border-r md:flex ${isChatActive ? 'hidden' : 'flex'}`}>
      
      {/* Header */}
      <div className="p-4 sm:p-5 pb-3 flex items-center justify-between shrink-0">
        <h2 className="text-xl md:text-2xl font-bold">Inbox</h2>
        <Link to="/" className="group flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 p-3 sm:px-4 sm:py-2.5 text-sm md:text-base font-medium hover:bg-white/10 transition w-fit">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 sm:w-4 sm:h-4 text-emerald-400 group-hover:-translate-x-1 transition">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
          </svg>
        </Link>
      </div>

      {/* Search */}
      <div className="px-4 sm:px-5 pb-4 shrink-0">
        <SearchInput value={searchQuery} onChange={setSearchQuery} placeholder="Search products or users..." />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 px-4 sm:px-5 pb-4 shrink-0 border-b border-white/10">
        {['all', 'buying', 'selling'].map((f) => (
          <button
            key={f}
            onClick={() => setChatFilter(f as 'all' | 'buying' | 'selling')}
            className={`flex-1 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-semibold uppercase tracking-wider transition ${
              chatFilter === f ? "bg-emerald-500 text-slate-950 shadow-md" : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      
      {/* Conversation List */}
      <div className="overflow-y-auto no-scrollbar flex-1 p-3 sm:p-4 space-y-2">
        {filteredConversations?.length === 0 && (
          <div className="text-center text-slate-500 text-sm md:text-base mt-10">
            No {chatFilter !== 'all' ? chatFilter : ''} conversations found.
          </div>
        )}

        {filteredConversations?.map((conv, index) => {
          const isActive = Number(productId) === conv.product.id && Number(userId) === conv.other_user.id;
          const isSelling = conv.role === 'selling';
          return (
            <button
              key={index}
              onClick={() => onConversationClick(conv.product.id, conv.other_user.id)}
              className={`w-full text-left p-3 sm:p-4 rounded-2xl transition flex flex-col gap-2 ${isActive ? "bg-emerald-500/20 border border-emerald-500/30" : "hover:bg-white/5 border border-transparent"}`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-emerald-400 text-base md:text-lg line-clamp-1 pr-6">{conv.product.product_name}</p>
                  <p className="text-sm md:text-base text-slate-200">{conv.other_user.first_name} {conv.other_user.last_name}</p>
                </div>
                {conv.unread_count > 0 && (
                  <span className="flex h-5 w-5 md:h-6 md:w-6 shrink-0 items-center justify-center rounded-full bg-red-500 text-[10px] md:text-xs font-bold text-white shadow-lg shadow-red-500/50">
                    {conv.unread_count}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between mt-1">
                <p className={`text-xs md:text-sm truncate max-w-[70%] ${conv.unread_count > 0 ? "text-white font-semibold" : "text-slate-500"}`}>
                  {conv.last_message || "Sent an attachment"} 
                </p>
                <span className={`px-2 py-0.5 md:py-1 rounded-md border text-[9px] md:text-[10px] uppercase tracking-wider font-bold ${isSelling ? "bg-amber-500/10 text-amber-400 border-amber-500/20" : "bg-blue-500/10 text-blue-400 border-blue-500/20"}`}>
                  {isSelling ? 'Selling' : 'Buying'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};