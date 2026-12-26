import image from './what.png';
export default typeof image === 'string' ? image : image.src;
