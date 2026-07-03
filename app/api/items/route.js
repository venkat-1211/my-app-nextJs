export async function GET(request) {
    const type = request.nextUrl.searchParams.get("type");
    console.log("Type: ", type);
    return Response.json({ 
        items: ["item1", "item2", "item3"],
        message: "Success",
        method: "GET"
    });
}

export async function POST(request) {
    const data = await request.json();
    console.log("Data: ", data);
    return Response.json({ 
        items: ["item1", "item2", "item3"],
        message: "Success",
        method: "POST"
    });
}