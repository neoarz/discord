import image from './yikes.png';
export default typeof image === 'string' ? image : image.src;
