import image from './screaming.png';
export default typeof image === 'string' ? image : image.src;
