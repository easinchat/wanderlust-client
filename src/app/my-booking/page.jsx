import BookingCancle from "@/components/BookingCancle";
import { auth } from "@/lib/auth";
import { TrashBin } from "@gravity-ui/icons";
import { headers } from "next/headers";
import React from "react";

const MyBookingPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });

  const { token } = await auth.api.getToken({
    headers: await headers(),
  });

  const user = session?.user;
  console.log(user.id);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_UR}/booking/${user?.id}`,
    {
      headers: { authorization: `Bearer ${token}` },
    },
  );
  const data = await res.json();
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">My Bookings : {data.length}</h2>

      <div className="space-y-4">
        {data.map((booking) => (
          <div
            key={booking._id}
            className="flex flex-col md:flex-row gap-5 border rounded-xl p-4 shadow-sm"
          >
            {/* Image */}
            <img
              src={booking.imageUrl}
              alt={booking.destinationName}
              className="w-full md:w-56 h-40 object-cover rounded-lg"
            />

            {/* Details */}
            <div className="flex-1 space-y-2">
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                Confirmed
              </span>

              <h3 className="text-xl font-semibold">
                {booking.destinationName}
              </h3>

              <p className="text-sm text-gray-500">
                {booking.category} • {booking.country}
              </p>

              <p className="text-sm text-gray-500">
                Departure:{" "}
                {new Date(booking.departureDate).toLocaleDateString()}
              </p>

              <p className="text-sm text-gray-500">
                Duration: {booking.duration}
              </p>

              <h3 className="text-lg font-semibold text-cyan-600">
                ${booking.price}
              </h3>
            </div>

            {/* Actions */}
            <div className="flex md:flex-col gap-2 justify-end">
              <BookingCancle bookingId={booking._id}></BookingCancle>

              <button className="bg-cyan-600 text-white px-4 py-2 rounded text-sm">
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookingPage;
