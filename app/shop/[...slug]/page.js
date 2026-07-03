export default function ShopPost({ params }) {
    return (
        <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
            <h1 className="text-6xl text-red-600">Shop Post</h1>
            <p className="text-2xl text-blue-700">Slug: {params.slug[1]}</p>
        </div>
    );
}