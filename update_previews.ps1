# PowerShell script to update all template preview paths
$filePath = "c:\Users\MUKESH\OneDrive\Desktop\FAAYAS\updated_one\updated_one\portfolio-build-main\portfolio-build-main\src\data\templates.ts"
$content = Get-Content $filePath -Raw

# Mechanical templates
$content = $content -replace "id: 6,([^}]+)previewImage: '/templates/Hudson/images/intro-bg\.jpg'", "id: 6,`$1previewImage: '/templates/previews/mechcore_preview_1767785517197.png'"
$content = $content -replace "id: 7,([^}]+)previewImage: '/templates/Hudson/images/intro-bg\.jpg'", "id: 7,`$1previewImage: '/templates/previews/designforge_preview_1767785535177.png'"
$content = $content -replace "id: 8,([^}]+)previewImage: '/templates/Hudson/images/intro-bg\.jpg'", "id: 8,`$1previewImage: '/templates/previews/manufacto_preview_1767785555943.png'"
$content = $content -replace "id: 9,([^}]+)previewImage: '/templates/Hudson/images/intro-bg\.jpg'", "id: 9,`$1previewImage: '/templates/previews/automech_preview_1767785580149.png'"
$content = $content -replace "id: 10,([^}]+)previewImage: '/templates/Hudson/images/intro-bg\.jpg'", "id: 10,`$1previewImage: '/templates/previews/engineerx_preview_1767785598042.png'"

# Civil templates
$content = $content -replace "id: 11,([^}]+)previewImage: '/templates/iPortfolio/assets/img/hero-bg\.jpg'", "id: 11,`$1previewImage: '/templates/previews/civilpro_preview_1767785652667.png'"
$content = $content -replace "id: 12,([^}]+)previewImage: '/templates/iPortfolio/assets/img/hero-bg\.jpg'", "id: 12,`$1previewImage: '/templates/previews/structura_preview_1767785679662.png'"
$content = $content -replace "id: 13,([^}]+)previewImage: '/templates/iPortfolio/assets/img/hero-bg\.jpg'", "id: 13,`$1previewImage: '/templates/previews/buildtrack_preview_1767785701679.png'"
$content = $content -replace "id: 14,([^}]+)previewImage: '/templates/iPortfolio/assets/img/hero-bg\.jpg'", "id: 14,`$1previewImage: '/templates/previews/siteview_preview_1767785720941.png'"
$content = $content -replace "id: 15,([^}]+)previewImage: '/templates/iPortfolio/assets/img/hero-bg\.jpg'", "id: 15,`$1previewImage: '/templates/previews/infralead_preview_1767785742064.png'"

# Business templates
$content = $content -replace "id: 16,([^}]+)previewImage: '/templates/LinkedPro/images/preview\.jpg'", "id: 16,`$1previewImage: '/templates/previews/proprofile_preview_1767785776275.png'"
$content = $content -replace "id: 17,([^}]+)previewImage: '/templates/LinkedPro/images/preview\.jpg'", "id: 17,`$1previewImage: '/templates/previews/clientfirst_preview_1767785797798.png'"
$content = $content -replace "id: 18,([^}]+)previewImage: '/templates/LinkedPro/images/preview\.jpg'", "id: 18,`$1previewImage: '/templates/previews/brandyou_preview_1767785852431.png'"
$content = $content -replace "id: 19,([^}]+)previewImage: '/templates/LinkedPro/images/preview\.jpg'", "id: 19,`$1previewImage: '/templates/previews/corpclean_preview_1767785870653.png'"

$content | Set-Content $filePath -NoNewline
Write-Host "Successfully updated all template preview paths!"
