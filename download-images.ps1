$images = @{
  'magazine-layout.jpg' = 'https://images.unsplash.com/photo-1614332287897-cdc485fa562d?q=80&w=800&auto=format&fit=crop'
  '3d-abstract-art.jpg' = 'https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=800&auto=format&fit=crop'
  'motion-graphics.jpg' = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop'
  'youtube-thumbnail.jpg' = 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=800&auto=format&fit=crop'
  'event-flyer.jpg' = 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop'
  'corporate-stationery.jpg' = 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=800&auto=format&fit=crop'
  'urban-photo.jpg' = 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=800&auto=format&fit=crop'
  'abstract-visual-art.jpg' = 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800&auto=format&fit=crop'
  'portrait-study.jpg' = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop'
  'digital-illustration.jpg' = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop'
  'business-card.jpg' = 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?q=80&w=800&auto=format&fit=crop'
  'app-icons.jpg' = 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=800&auto=format&fit=crop'
  'brand-pattern.jpg' = 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop'
  'infographic.jpg' = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop'
  'vinyl-record.jpg' = 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop'
  'vector-illustration.jpg' = 'https://images.unsplash.com/photo-1561070791-36c11301b7ad?q=80&w=800&auto=format&fit=crop'
  'profile-photo.jpg' = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop'
  'design-tools.jpg' = 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop'
  'hero-design-front.jpg' = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop'
  'hero-design-back.jpg' = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1000&auto=format&fit=crop'
  'project-showcase.jpg' = 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop'
}

foreach ($name in $images.Keys) {
  try {
    Invoke-WebRequest -Uri $images[$name] -OutFile "public\images\$name" -TimeoutSec 30
    Write-Host "Downloaded: $name"
  } catch {
    Write-Host "Failed: $name - $_"
  }
}
Write-Host "Done!"
