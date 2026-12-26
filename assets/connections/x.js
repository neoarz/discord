import image from './x.png';
export default typeof image === 'string' ? image : image.src;
