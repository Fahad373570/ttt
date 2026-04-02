import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";

export default function CountButtons({ setCount }) {
  return (
    <div className="button-container">
      
      <button
        className="count-btn"
        onClick={() => {
          setCount(prev => {
            if (prev > 0) {
              return prev - 1;
            }
            return prev;
          });
        }}
      >
        <MinusIcon className="count-btn-icon" />
      </button>

      <button
        className="count-btn"
        onClick={() => {
          setCount(prev => {
            if (prev < 5) {
              return prev + 1;
            }
            return prev;
          });
        }}
      >
        <PlusIcon className="count-btn-icon" />
      </button>

    </div>
  );
}