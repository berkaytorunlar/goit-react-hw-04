import css from "./ImageCard.module.css";

const ImageCard = ({ item, onClick }) => {
  return (
    <div className={css.card} onClick={onClick}>
      <img
        src={item.urls.small}
        alt={item.alt_description}
        className={css.image}
      />
    </div>
  );
};

export default ImageCard;
