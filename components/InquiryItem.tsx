import Link from "next/link";
import { deleteInquiry, toggleInquiryAnswered } from "@/lib/actions/inquiries";
import { formatDate } from "@/lib/format";
import type { Inquiry } from "@/lib/types";

interface InquiryItemProps {
  inquiry: Inquiry;
  view: "received" | "sent"; // owners can mark answered; senders can delete
}

export default function InquiryItem({ inquiry, view }: InquiryItemProps) {
  return (
    <li className="card">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-semibold">
            <Link href={`/rooms/${inquiry.roomId}`} className="text-teal-800 hover:underline">
              {inquiry.roomTitle}
            </Link>
          </p>
          <p className="text-sm text-slate-600">
            {view === "received"
              ? `From ${inquiry.senderName} (${inquiry.senderEmail})`
              : "Sent by you"}{" "}
            · {formatDate(inquiry.createdAt)}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-sm font-semibold ${
            inquiry.answered ? "bg-teal-100 text-teal-900" : "bg-amber-100 text-amber-900"
          }`}
        >
          {inquiry.answered ? "Answered" : "Waiting for reply"}
        </span>
      </div>
      <p className="mt-3 text-slate-800">{inquiry.message}</p>
      <div className="mt-3">
        {view === "received" ? (
          <form action={toggleInquiryAnswered.bind(null, inquiry.id, !inquiry.answered)}>
            <button type="submit" className="btn-secondary text-sm">
              {inquiry.answered ? "Mark as not answered" : "Mark as answered"}
            </button>
          </form>
        ) : (
          <form action={deleteInquiry.bind(null, inquiry.id)}>
            <button
              type="submit"
              className="btn-danger text-sm"
              aria-label={`Delete inquiry about ${inquiry.roomTitle}`}
            >
              Delete
            </button>
          </form>
        )}
      </div>
    </li>
  );
}
