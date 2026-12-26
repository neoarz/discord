import image from './facts.png';
export default typeof image === 'string' ? image : image.src;
