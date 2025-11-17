# 网上全景展厅项目

本VR项目基于 Vue3 + Typescript + Photo Sphere Viewer 开发。

public下资源文件说明：
  - `hotspot` 是预置的动效按钮图片精灵图, 默认 86x86 * 24帧, 支持不同尺寸，大小与帧数调整需要再 hotspot.json 中进行配置
  - `preview` 是素材明细文件夹，可依据自己喜欢进行归类，主要放置一些视频明细、照片明细，用于全景交互后查看细节
  - `sphere` 是全景明细，可依据自己喜欢进行归类，放置全景照片缩略图（弱网环境快速加载）和瓦片图（tile，用于渐进式叠加高清图）
  - ### `hotspot.json` 动态按钮配置
    ```json
    "text": {
      "url": "./hotspot/text.png",
      "width": 48,
      "height": 48,
      "duration": 2000,
      "direction": "V",
      "frame": 24,
      "alt": "点击查看描述",
      "title": "查看文字详情"
    }
    ```
    以上方为例
    - `text` 是动效图标名称，可以在sphere.json中配置使用；
    - `url` 是对应精灵图的地址；
    - `width` 是默认全景中对应元素的宽度；
    - `height` 是默认全景中对应元素的高度；
    - `duration` 是对应动效的播放时长（对应 frame 帧数在几秒内完成播放）；
    - `direction` 是标识精灵图应当按什么方向播放（V垂直, H水平）；
    - `frame` 是标识精灵图一共含有多少帧数；
    - `alt` 和原生HTML属性语义一致，鼠标驻留显示的提示词
    - `title` 精灵图上方标题内容
  - ### `shper.json` 配置
    ```json
    {
      "name": "",
      "categories": [],
      "scenes": [],
      "sounds": [], // 未实现
      "videos": []  // 未实现
    }
    ```
    - `name`: 全景项目的标题
    - `categories`: 场景菜单内容
    - `scenes`: 场景明细配置
    - `sounds`: 声音资源配置 - 未实现
    - `videos`: 视频资源配置 - 未实现

    - 配置说明：
      ---
      ### categories:
      ```json
      [{
        "id": 1,
        "name": "前言",
        "children": [ // 可选项
          {
            "id": "1-1", // 不支持 `-0` 结尾,
            "name": "前言 1"
          }
        ]
      }, ...]
      ```
      `id`: 菜单的ID  
      `name`: 菜单的名称  
      `children`: 子菜单  
      该项配置将会以下方场景菜单的方式展示，可以用于场景切换  

      ---
      ### scenes:
      ```json
      {
        "id": 1,
        "catecoryId": "1",
        "name": "前言",
        "basePath": "./sphere/some-shpere/",
        "width": 16384,
        "tile": true,
        "config": {},
        "hotspots": []
      }
      ```
      `id`: 全景资源ID  
      `catecoryId`: 菜单ID  
      `name`: 全景名称  
      `basePath`: 全景照片资源加载地址（对应public、发布后根路径）  
      `width`: 全景图的宽度（一般长宽比2:1）  
      `tile`: 是否使用瓦片图加载  

      `config`: 对应全景视角进行调整, 可不填
      ```json
      {
        "yaw": 0,
        "pitch": 0,
        "zoom": 10,
      }
      ```
      - yaw: 偏航角, 控制全景视角左右旋转  
      - pitch: 俯仰角, 控制全景视角上下旋转  
      - zoom: 缩放，控制可视范围  
      
      `hotspots`: 配置全景中可交互元素和动作
      ```json
      {
        "id": "1.1",
        "type": "scene",  // 可选 scene场景 image图片 text文字说明
        "title": "标题",  // 覆盖默认hotspot配置
        "position": {     // 交互元素在场景中的位置 
          "yaw": 0,
          "pitch": 0
        },
        "icon": {         // 图标样式配置，可选项
          "url": "./hotspot/xxx.png", // 指定图标，可选项
          "transform": "rotateX(60deg)" // 配置形变，可选项
        },
        "data": {}        // 数据配置，不同的type有不同的配置选项
      }
      ```
      不同 `type` 对应的 `data` 是不一样的，如下所示：
      ```json
      {
        // 跳转到指定全景
        "scene": { "sceneId": 1 },  
        // 打开高清图
        "image": { "images": ["./preview/some-img/img.jpg"] },  
        // 打开文字说明框，换行符使用 /n 表示
        "text": { "title": "标题", "content": "文本内容" }  
      }
      ```

      以上配置建议搭配 `sphere.json` 中的内容进行理解。


## 致谢：  
[Photo Sphere Viewer](https://photo-sphere-viewer.js.org/ "全景播放器")  
[vite-plugin-fake-server](https://github.com/condorheroblog/vite-plugin-fake-server "接口模拟器")


## 线上项目：  
[网上展厅](https://www.xmda.gov.cn/dawh/wszt/3dzt/)


## License:  
[MIT](https://opensource.org/license/MIT)

Copyright (c) 2024-present, Arayui