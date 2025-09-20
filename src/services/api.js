export async function fetchUserByPhone(phone) {
    const response = await fetch(`http://localhost:8091/fetch/user/phone/${phone}`);
    if (!response.ok){
        if(response.status == 404){
            throw new Error('User not found');
        }
        throw new Error('Failed to fetch user');
    }
    return response.json();
}