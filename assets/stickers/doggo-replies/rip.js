import image from './rip.png';
export default typeof image === 'string' ? image : image.src;
