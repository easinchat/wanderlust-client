"use client";
import { authClient } from "@/lib/auth-client";
import { TrashBin } from "@gravity-ui/icons";
import { AlertDialog, Button } from "@heroui/react";

const BookingCancle = ({ bookingId }) => {
  const handleDelete = async () => {
    const { data: tokenData } = await authClient.getToken();

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SERVER_UR}/booking/${bookingId}`,
      {
        method: "DELETE",
        headers: {
          "content-type": "application.json",
          authorization: `Bearer ${tokenData?.token}`,
        },
      },
    );
    const data = await res.json();
    console.log(data);
    window.location.reload();
  };

  return (
    <AlertDialog>
      <Button className="border flex gap-2 border-red-300 text-red-500 px-4 py-2 rounded text-sm">
        <TrashBin></TrashBin> Cancle
      </Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>
                Delete Booking permanently?
              </AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body></AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button onClick={handleDelete} slot="close" variant="danger">
                Delete
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
};

export default BookingCancle;
