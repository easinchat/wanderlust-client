"use client";
import React, { useState } from "react";
import { Calendar } from "@gravity-ui/icons";
import { Button, DateField, Label } from "@heroui/react";

import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const BookingCard = ({ destination }) => {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const [departureDate, setDepartureDate] = useState(null);
  const {
    price,
    _id,
    category,
    country,
    description,
    destinationName,
    duration,
    imageUrl,
  } = destination;

  //   console.log(user);

  const handleBookNow = async () => {
    if (isPending) return;

    if (!user?.id) {
      alert("Please login first");
      return;
    }

    const bookingData = {
      userId: user?.id,
      userName: user?.name,
      userImage: user?.image,
      destinationId: _id,
      destinationName,
      price,
      category,
      country,
      description,
      imageUrl,
      duration,
      departureDate: new Date(departureDate),
    };
    // console.log(bookingData);

    const { data: tokenData } = await authClient.token();

    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_UR}/booking`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${tokenData?.token}`,
      },
      body: JSON.stringify(bookingData),
    });
    const data = await res.json();
    toast.success("You Booked successfully");
    console.log(data);
  };

  return (
    <div>
      <div className="w-full max-w-[280px] bg-white p-5 shadow-md border border-gray-100">
        {/* Price */}
        <div className="mb-7">
          <p className="text-xs text-gray-500">Starting from</p>

          <h2 className="text-2xl font-bold text-cyan-600">$ -{price}</h2>

          <p className="text-xs text-gray-500">per person</p>
        </div>

        {/* Date */}
        <div className="mb-5">
          <DateField
            onChange={setDepartureDate}
            className="w-[256px]"
            name="date"
          >
            <Label>Date</Label>
            <DateField.Group>
              <DateField.Input>
                {(segment) => <DateField.Segment segment={segment} />}
              </DateField.Input>
              <DateField.Suffix>
                <Calendar className="size-4 text-muted" />
              </DateField.Suffix>
            </DateField.Group>
          </DateField>
        </div>

        {/* Book Now Button */}
        <Button
          href="/booking"
          onClick={handleBookNow}
          className="flex items-center justify-center gap-2 w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 text-sm font-medium transition"
        >
          Book Now
          <span>→</span>
        </Button>

        {/* Benefits */}
        <div className="mt-4 space-y-2 text-[11px] text-gray-500">
          <p className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            Free cancellation up to 7 days
          </p>

          <p className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            Travel insurance included
          </p>

          <p className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            24/7 customer support
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookingCard;
