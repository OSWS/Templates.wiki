# [0.3.0](0.3.0)

## Types

* [TData: Renderer|sync|async|Mixin](0.3.0-TData)
* [TCallback: (error, result) => void](0.3.0-TCallback)
* [TSelector: string](0.3.0-TSelector)
* [TInjector: () => void](0.3.0-TInjector)
* [TAttributes: \[name: string\]: TData](0.3.0-TAttributes)
* [TContext: TData](0.3.0-TContext)

## API

Node.js:
```js
var T = require('oswst');
```

Require.js:
```js
define(['oswst'], function(T) {});
```

`window`:
```js
var T = window.oswst(_, async);
```

* [Templates](0.3.0-Templates)
  * [.compile](0.3.0-Templates#include)
  * [.include](0.3.0-Templates#include)
  * [.render](0.3.0-Templates#render)
  * [.renderContext](0.3.0-Templates#renderContext)
  * [.renderAttributes](0.3.0-Templates#renderAttributes)
  * [.renderSelector](0.3.0-Templates#renderSelector)
  * [.sync](0.3.0-Templates#sync)
  * [.isSyncFunction](0.3.0-Templates#isSyncFunction)
  * [.async](0.3.0-Templates#sync)
  * [.isAsyncFunction](0.3.0-Templates#isSyncFunction)
  * [.Prototype()](0.3.0-Prototype)
    * [._parent](0.3.0-Prototype#_parent)
    * [._arguments](0.3.0-Prototype#_arguments)
    * [.returner](0.3.0-Prototype#returner)
    * [.constructor](0.3.0-Prototype#constructor)
    * [.extend](0.3.0-Prototype#extend)
    * [._static](0.3.0-Prototype#_static)
  * [.Renderer](0.3.0-Renderer) > [.Prototype](0.3.0-Prototype)
    * [._data](0.3.0-Renderer#_data)
    * [.data](0.3.0-Renderer#data)
    * [._context](0.3.0-Renderer#_context)
    * [.context](0.3.0-Renderer#context)
    * [.render](0.3.0-Renderer#render)
    * [._render](0.3.0-Renderer#_static)
    * [.toString](0.3.0-Renderer#toString)
  * [.Data](0.3.0-Data) > [.Renderer](0.3.0-Renderer)
    * [._data](0.3.0-Data#_data)
    * [.data](0.3.0-Data#data)
    * [.prepend](0.3.0-Data#prepend)
    * [.append](0.3.0-Data#append)
  * [.data](0.3.0-data) > [.Data](0.3.0-Data)
  * [.Tag](0.3.0-Tag) > [.data](0.3.0-data)
    * [._name](0.3.0-Tag#_name)
    * [.name](0.3.0-Tag#name)
    * [._attributes](0.3.0-Tag#_attributes)
    * [.attributes](0.3.0-Tag#attributes)
    * [.selector](0.3.0-Tag#selector)
    * [._renderTag](0.3.0-Tag#_renderTag)
    * [._render](0.3.0-Tag#_render)
  * [.Single](0.3.0-Single) > [.Tag](0.3.0-Tag)
  * [.singles\[string\]](0.3.0-singles)
  * [.Double](0.3.0-Double) > [.Tag](0.3.0-Tag)
  * [.doubles\[string\]](0.3.0-doubles)
  * [.Doctype](0.3.0-Doctype) > [.Tag](0.3.0-Tag)
  * [.doctypes\[string\]](0.3.0-doctypes)
  * [.xml](0.3.0-xml) > [.Tag](0.3.0-Tag)
  * [.Mixin](0.3.0-Mixin) > [.Data](0.3.0-Data)
  * [.mixin](0.3.0-mixin) > [.Mixin](0.3.0-Mixin)
  * [.mixins\[string\]](0.3.0-mixins)
  * [.Module](0.3.0-Module) > [.Renderer](0.3.0-Renderer)
  * [.with](0.3.0-with)