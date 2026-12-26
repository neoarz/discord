import image from './hungry.png';
export default typeof image === 'string' ? image : image.src;
