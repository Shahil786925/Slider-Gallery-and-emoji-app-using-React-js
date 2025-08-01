import React, { useState } from 'react';
import EmojiPicker from 'emoji-picker-react';
import './EmojiSearch.css';

function EmojiDisplay({ emoji }) {
  return emoji ? <div className="selected">&#x{emoji.unified.toLowerCase()};</div> : null;
}

export default function EmojiSearch() {
  const [chosenEmoji, setChosenEmoji] = useState(null);

  const onEmojiClick = (emojiObject) => {
    setChosenEmoji(emojiObject);
  };

  return (
    <div className="emoji-search">
      <h2>Emoji Picker / Search</h2>
      <EmojiPicker onEmojiClick={onEmojiClick} />
      {chosenEmoji && (
        <p className="output">
          You picked: <EmojiDisplay emoji={chosenEmoji} /> {chosenEmoji.emoji}
        </p>
      )}
    </div>
  );
}
