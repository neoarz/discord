import image from './matey.webp';
export default typeof image === 'string' ? image : image.src;
