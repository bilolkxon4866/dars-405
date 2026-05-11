import BookItem from "./bookItem.tsx";

export default function App() {
    return <div className="min-h-screen bg-[#0D0F10] flex items-center justify-center p-6">
        <div className="bg-[#1A1D1F] w-[500px] rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-white text-xl font-bold">Top kitoblar</h2>
            <span className="text-gray-400 text-sm cursor-pointer">Barchasi {">"}</span>
        </div>
        <div className="flex flex-col gap-5">
            <BookItem image="/ot.png" title="Shaxmatdagi qobiliyatlaringizga qayta baxo bering" author="J.Silman"/>
            <BookItem image="/mysistem.png" title="Mening tizimim" author="A.Nimzowitsch"/>
            <BookItem image="/shahmatXoni.png" title="Zurixdagi shaxmat musobaqasi" author="D.Bronstein"/>
            <BookItem image="/bobby.png" title="Mening esdaqolarli o'yinlarim" author="B.Fischer"/>
        </div>
    </div>
    </div>
}