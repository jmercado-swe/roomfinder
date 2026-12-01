import { deleteRoom } from "@/lib/actions/rooms";

interface DeleteRoomButtonProps {
  roomId: string;
  title: string;
}

// Small form that sends the room id to the deleteRoom Server Action
export default function DeleteRoomButton({ roomId, title }: DeleteRoomButtonProps) {
  return (
    <form action={deleteRoom.bind(null, roomId)}>
      <button type="submit" className="btn-danger" aria-label={`Delete listing: ${title}`}>
        Delete
      </button>
    </form>
  );
}
