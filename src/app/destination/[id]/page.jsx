import BookingCard from "@/components/BookingCard";
import { DeleteAlert } from "@/components/DeleteAlert";
import { EditModal } from "@/components/EditModal";
import { auth } from "@/lib/auth";
import { Card } from "@heroui/react";
import { headers } from "next/headers";
import Image from "next/image";

const DestinationDetailsPage = async ({ params }) => {
  const { id } = await params;
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });

  // console.log(token);
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_UR}/destination/${id}`,
    {
      headers: {
        authorization: `Bearer ${token}`,
      },
    },
  );

  const destination = await res.json();

  // console.log(destination);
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
    <div className="flex justify-evenly container mx-auto">
      <Card className="">
        <div className="flex items-center gap-3 justify-end">
          <EditModal destination={destination}></EditModal>

          <DeleteAlert destination={destination}></DeleteAlert>
        </div>

        {/* Destination Image */}
        <div className=" h-full w-full flex justify-center rounded-3xl object-cover">
          <Image
            src={destination?.imageUrl}
            alt={destinationName}
            className="object-cover"
            height={500}
            width={500}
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

          <button className="pt-1 text-left text-xs font-semibold text-cyan-600 underline">
            BOOK NOW ↗
          </button>
        </div>
      </Card>
      <div>
        <BookingCard destination={destination}></BookingCard>
      </div>
    </div>
  );
};

export default DestinationDetailsPage;
