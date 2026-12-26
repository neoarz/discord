import image from './holo.webp';
export default typeof image === 'string' ? image : image.src;
