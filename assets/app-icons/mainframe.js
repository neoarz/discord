import image from './mainframe.webp';
export default typeof image === 'string' ? image : image.src;
