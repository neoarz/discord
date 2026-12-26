import image from './stuffed.png';
export default typeof image === 'string' ? image : image.src;
