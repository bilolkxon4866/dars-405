function BookItem({ image, title, author }: any) {
    return (
        <div className="flex items-center gap-4 py-3 border-b border-white/5">
            <img src={image} className="w-20 h-28 object-cover rounded-md" alt="" />
            <div className="flex flex-col">
                <h3 className="text-white text-[18px] font-bold">{title}</h3>
                <p className="text-gray-400 text-[16px]">{author}</p>
            </div>
        </div>
    );
}
export default BookItem;