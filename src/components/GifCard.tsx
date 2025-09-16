"use client";

type Props = {
  url: string;
  title: string;
};

export default function GifCard({ url, title }: Props) {
  return (
    <div className="flex flex-col items-center p-2 bg-white rounded-lg shadow hover:shadow-lg transition">
      <img src={url} alt={title} className="rounded-md w-full h-40 object-cover" />
      <p className="text-sm text-gray-600 mt-2 text-center">{title}</p>
    </div>
  );
}
