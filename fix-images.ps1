# Download correct replacement images for mismatched portfolio entries

# YouTube Thumbnail Kit - actual YouTube thumbnails design image
Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=800&auto=format&fit=crop' -OutFile 'public\images\youtube-thumbnail.jpg' -TimeoutSec 30
Write-Host "youtube-thumbnail done"

# Digital Illustration - proper digital art / illustration
Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1561336526-2914f13ceb36?q=80&w=800&auto=format&fit=crop' -OutFile 'public\images\digital-illustration.jpg' -TimeoutSec 30
Write-Host "digital-illustration done"

# Minimalist Business Card - clean business card design
Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1572502742864-f61ff6e8e0ab?q=80&w=800&auto=format&fit=crop' -OutFile 'public\images\business-card.jpg' -TimeoutSec 30
Write-Host "business-card done"

# App Icon Set - proper app icons grid
Invoke-WebRequest -Uri 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop' -OutFile 'public\images\app-icons.jpg' -TimeoutSec 30
Write-Host "app-icons done"

# Delete unused hero images
Remove-Item 'public\images\hero-design-front.jpg' -ErrorAction SilentlyContinue
Remove-Item 'public\images\hero-design-back.jpg' -ErrorAction SilentlyContinue
Write-Host "Deleted unused hero images"

Write-Host "All done!"
