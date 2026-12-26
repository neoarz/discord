import image from './evil.png';
export default typeof image === 'string' ? image : image.src;
