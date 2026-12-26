import image from './bake.png';
export default typeof image === 'string' ? image : image.src;
