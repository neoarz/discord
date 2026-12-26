import image from './fox-hat.png';
export default typeof image === 'string' ? image : image.src;
