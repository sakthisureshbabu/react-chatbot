import { useRef, useEffect } from "react";
import { ChatMessage } from "./ChatMessage";
import './ChatMessages.css';

export function ChatMessages({ chatMessages }) {
  const componentRef = useRef(null);

  useEffect(() => {
    const containerElem = componentRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);
  
  return (
    <div className="chat-messages-container" ref={componentRef}>
      {chatMessages.map(({message, sender, id}) => {
        return (
          <ChatMessage message={message} sender={sender} key={id} />
        );
      })}
    </div>
  );
}
