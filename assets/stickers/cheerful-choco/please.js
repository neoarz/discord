import image from './please.png';
export default typeof image === 'string' ? image : image.src;
