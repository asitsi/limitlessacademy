const BASEURL =  process.env.NEXT_PUBLIC_BASEURL;

// get all images
export const getLimitlessImages = async () => {
    const response = await fetch(`${BASEURL}/getLimitlessImages`, {
      method: 'GET',
    });
    return response.json();
  }