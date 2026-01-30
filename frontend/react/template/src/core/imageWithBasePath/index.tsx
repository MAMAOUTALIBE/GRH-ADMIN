
import { img_path } from '../../environment';


interface Image {
  className?: string;
  src: string;
  alt?: string;
  height?: number;
  width?: number;
  id?: string;
  style?: React.CSSProperties;
}

const ImageWithBasePath = (props: Image) => {
  // Combine the base path and the provided src to create the full image source URL
  let fullSrc = props.src;

  // Check if the source is already an absolute URL, data URI, or starts with a slash
  const isAbsoluteOrRoot =
    props.src.startsWith('http') ||
    props.src.startsWith('data:') ||
    props.src.startsWith('//') ||
    props.src.startsWith('/');

  if (!isAbsoluteOrRoot) {
    fullSrc = `${img_path}${props.src}`;
  }

  return (
    <img
      className={props.className}
      src={fullSrc}
      height={props.height}
      alt={props.alt}
      width={props.width}
      id={props.id}
      style={props.style}
    />
  );
};

export default ImageWithBasePath;
