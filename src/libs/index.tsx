const BASEURL = process.env.NEXT_PUBLIC_BASEURL;

// get all images
export const getLimitlessImages = async () => {
    if (!BASEURL) {
      throw new Error("NEXT_PUBLIC_BASEURL is not configured.");
    }

    const response = await fetch(`${BASEURL}/getLimitlessImages`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error("Failed to load limitless images.");
    }

    return response.json();
  }
