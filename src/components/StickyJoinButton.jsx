function StickyJoinButton({ onOpenModal }) {
  return (
    <div className="fixed bottom-5 right-5 z-[60]">
      <button className="btn-primary shadow-[0_18px_50px_rgba(255,74,31,0.35)]" onClick={onOpenModal}>
        Join Now
      </button>
    </div>
  );
}

export default StickyJoinButton;
