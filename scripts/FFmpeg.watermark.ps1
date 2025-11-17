# 获取当前路径
$folder = Get-Location
# 定义水印图片路径
$watermarkImage = Join-Path $folder "watermark.png"

# 获取视频文件列表
$files = Get-ChildItem -Path $folder -Recurse -Filter "*.jpg"
 
foreach ($file in $files) {
  # 备份原有文件
  Copy-Item -Path $file.FullName -Destination ($file.DirectoryName + "\" + $file.Name + ".bak")

  # 设置输出文件名和路径
  $output = Join-Path $file.DirectoryName ($file.Name)

  # 水印
  $ffmpegCommand = @"
ffmpeg -i "$($file.FullName)" -i "$watermarkImage" -filter_complex "[0:v][1:v]overlay=x='if(gte(W-w/2,0),(W-w)/2,0)':y='if(gte(H-h/2,0),(H-h)/2,0)'" -q 0.1 "$output" -y
"@ 

  # 执行ffmpeg命令
  Invoke-Expression $ffmpegCommand
  # write-host $ffmpegCommand
}