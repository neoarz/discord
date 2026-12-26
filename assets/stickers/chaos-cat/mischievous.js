import image from './mischievous.png';
export default typeof image === 'string' ? image : image.src;
