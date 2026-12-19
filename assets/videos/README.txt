RAJPUT LUXURY CARS — Hero Background Video Slot
================================================

Drop a royalty-free classic/vintage car driving video (MP4, H.264, muted, ~5–15 seconds, ideally under 8 MB) into this folder named:

    hero-car.mp4

Recommended free sources (choose only vintage/classic cars):
- Pexels: https://www.pexels.com/search/videos/vintage%20car%20driving/
- Mixkit: https://mixkit.co/free-stock-video/car/

Then open index.html and uncomment the single <source> line inside <video class="hero-video">:

    <source src="assets/videos/hero-car.mp4" type="video/mp4">

Until a video file is added, the hero automatically displays the animated approaching-car fallback using assets/images/hero-vintage.jpg with zero console errors.
