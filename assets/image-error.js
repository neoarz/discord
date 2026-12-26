import image from './image-error.svg';
export default typeof image === 'string' ? image : image.src;
