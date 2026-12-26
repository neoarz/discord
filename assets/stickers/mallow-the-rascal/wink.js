import image from './wink.png';
export default typeof image === 'string' ? image : image.src;
