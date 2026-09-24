import React, { memo } from "react";
import MessageBubble from "./MessageBubble";

interface MessageGroupProps {
  date: string;
  messages: any[];
  userId: string | number | undefined;
}

const MessageGroup = memo(
  ({ date, messages, userId }: MessageGroupProps) => {
    const getFormattedDate = () => {
      const currentDate = new Date();
      const selectedDate = new Date(date);

      // Normalize both dates to remove time portion
      const normalize = (d: Date) =>
        new Date(d.getFullYear(), d.getMonth(), d.getDate());
      const today = normalize(currentDate);
      const selected = normalize(selectedDate);

      const diffInDays =
        (today.getTime() - selected.getTime()) / (1000 * 60 * 60 * 24);

      const isToday = diffInDays === 0;
      const isYesterday = diffInDays === 1;

      // Start of current week (Monday)
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - ((today.getDay() + 6) % 7));

      // End of current week (Sunday)
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);

      const isCurrentWeek = selected >= startOfWeek && selected <= endOfWeek;

      if (isToday) return "Today";
      if (isYesterday) return "Yesterday";
      if (isCurrentWeek)
        return selected.toLocaleDateString("en-US", { weekday: "long" });
      return selected.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    };

    const formattedDate = getFormattedDate();
    return (
      <div key={date}>
        {/* Date Separator */}
        <div className="flex items-center justify-center my-4">
          <div className="bg-white px-3 py-1 rounded-full text-xs text-gray-500 shadow-sm">
            {/* {new Date(date).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })} */}
            {formattedDate}
          </div>
        </div>

        {/* Messages for this date */}
        <div className="space-y-1">
          {messages.map((msg: any, index: any) => {
            const isOwn = Number(msg.senderID) === Number(userId);
            const isLastInGroup =
              index === messages.length - 1 ||
              Number(messages[index + 1]?.senderID) !== Number(msg.senderID);

            return (
              <MessageBubble
                key={msg.id}
                message={msg}
                isOwn={isOwn}
                showAvatar={!isOwn}
                isLastInGroup={isLastInGroup}
              />
            );
          })}
        </div>
      </div>
    );
  },
  (prevProps, nextProps) => {
    // Custom comparison: only re-render if messages actually changed
    return (
      prevProps.date === nextProps.date &&
      prevProps.userId === nextProps.userId &&
      prevProps.messages === nextProps.messages &&
      prevProps.messages.length === nextProps.messages.length
    );
  }
);

MessageGroup.displayName = "MessageGroup";

export default MessageGroup;
