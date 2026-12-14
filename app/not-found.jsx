import Image from "next/image";
import notFoundImage from "./images/404.png";
import styles from "./style.module.css";

export default function NotFound() {
  return (
    <div className={styles["not-found"]}>
      <Image
        src={notFoundImage}
        alt="404 Not Found"
        className={styles["not-found-image"]}
        height={300}
        width='100%'
        priority
      />
    </div>
  );
}
