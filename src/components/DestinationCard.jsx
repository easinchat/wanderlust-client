import { Card } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";

const DestinationCard = ({ destination }) => {
  const {
    category,
    country,
    departureDate,
    description,
    destinationName,
    duration,
    imageUrl,
    price,
  } = destination;

  return (
    <Card>
      {/* Destination Image */}
      <div className="relative h-48 w-full flex justify-center rounded-3xl">
        <Image
          src={destination?.imageUrl}
          alt={destinationName}
          className="object-cover"
          height={150}
          width={150}
        />
      </div>

      {/* Destination Details */}
      <div className="space-y-2 p-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">📍 {country}</span>
          <span className="rounded bg-gray-100 px-2 py-1 text-xs">
            {category}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold text-gray-900">{destinationName}</h3>

          <p className="whitespace-nowrap font-semibold text-gray-900">
            ${price}
            <span className="text-xs font-normal text-gray-500">/Person</span>
          </p>
        </div>

        <p className="line-clamp-2 text-xs text-gray-500">{description}</p>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
          <span>📅 {duration}</span>
          <span>🛫 {departureDate}</span>
        </div>

        <Link href={`/destination/${destination?._id}`}>
          <button className="pt-1 text-left text-xs font-semibold text-cyan-600 underline">
            BOOK NOW ↗
          </button>
        </Link>
      </div>
    </Card>
  );
};

export default DestinationCard;
