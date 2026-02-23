import css from "./LoadMoreBtn.module.css";

const LoadMoreBtn = ({ onClick }) => {
  return (
    <div className={css.container}>
      <button className={css.button} onClick={onClick}>
        Daha Fazla Yükle
      </button>
    </div>
  );
};

export default LoadMoreBtn;
