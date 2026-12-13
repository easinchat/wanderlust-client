import DestinationCard from "@/components/DestinationCard";
import React from "react";

const DastinationPage = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_UR}/destination`);
  const destinations = await res.json();
  console.log(destinations);
  return (
    <div className="contaier mx-auto">
      <h1>All Destinations</h1>

      <div className="grid grid-cols-3 gap-5">
        {destinations.map((destination) => (
          <DestinationCard
            key={destination._id}
            destination={destination}
          ></DestinationCard>
        ))}
      </div>
    </div>
  );
};

export default DastinationPage;
