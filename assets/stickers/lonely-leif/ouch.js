import image from './ouch.png';
export default typeof image === 'string' ? image : image.src;
