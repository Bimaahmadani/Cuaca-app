export async function GET(request: Request) {
  try {
    // 1. Mengambil query parameter dari URL request.
    // Contoh: /api/weather?city=London
    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city");

    // 2. Validasi input dari client.
    // searchParams.get() dapat menghasilkan string atau null.
    // trim() menghapus spasi di awal dan akhir input.
    const searchCity = city?.trim();

    if (!searchCity) {
      return Response.json(
        { error: "City name is required." },
        { status: 400 }
      );
    }

    // Membatasi panjang input agar request tidak menerima
    // nama kota yang tidak wajar.
    if (searchCity.length > 100) {
      return Response.json(
        { error: "City name is too long." },
        { status: 400 }
      );
    }

    // 3. Mengambil API Key dari environment variable server.
    // Jangan menggunakan prefix NEXT_PUBLIC_ untuk secret.
    const apiKey = process.env.VISUALCR_API_KEY;

    // Pastikan API Key tersedia sebelum menghubungi provider.
    if (!apiKey) {
      console.error("Visual Crossing API key is not configured.");

      return Response.json(
        { error: "Weather service is not configured." },
        { status: 500 }
      );
    }

    // 4. Membangun URL untuk Visual Crossing API.
    // encodeURIComponent() mengamankan nama kota sebagai
    // satu bagian URL, termasuk jika mengandung spasi.
    const weatherUrl = new URL(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(searchCity)}`
    );

    // API Key dikirim melalui query parameter sesuai format
    // endpoint Visual Crossing.
    weatherUrl.searchParams.set("key", apiKey);

    // 5. Mengirim HTTP GET request dari server ke Visual Crossing.
    const response = await fetch(weatherUrl.toString(), {
      method: "GET",
      headers: {
        Accept: "application/json",
      },

      // Meminta Next.js agar tidak menggunakan cache untuk
      // request ini sehingga data cuaca diambil secara aktual.
      cache: "no-store",
    });

    // 6. Memeriksa apakah request ke Visual Crossing berhasil.
    if (!response.ok) {
      // Baca response sebagai teks karena pesan error dari
      // provider belum tentu berbentuk JSON.
      const errorMessage = await response.text();

      console.error(
        "Visual Crossing API error:",
        response.status,
        errorMessage
      );

      // Teruskan status untuk kesalahan input atau rate limit.
      // Kesalahan provider lainnya dipetakan menjadi 502.
      const status =
        response.status === 400 ||
        response.status === 404 ||
        response.status === 429
          ? response.status
          : 502;

      return Response.json(
        { error: "Unable to retrieve weather data." },
        { status }
      );
    }

    // 7. Mengubah response JSON menjadi objek JavaScript.
    const weatherData = await response.json();

    // 8. Mengirim data cuaca kembali kepada client.
    return Response.json(
      { data: weatherData },
      { status: 200 }
    );

  } catch (error) {
    // 9. Menangani error yang terjadi selama proses request,
    // misalnya kegagalan jaringan atau parsing response.
    console.error("Weather route error:", error);

    return Response.json(
      { error: "An unexpected error occurred while fetching weather data." },
      { status: 502 }
    );
  }
}
