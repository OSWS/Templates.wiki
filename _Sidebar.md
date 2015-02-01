# [0.2.7](0.2.7)

## Usage

* [Elements?](0.2.7-usage-elements)
* [Attributes?](0.2.7-usage-attributes)
* [Selector?](0.2.7-usage-selector)
* [Data?](0.2.7-usage-data)
* [Mixin?](0.2.7-usage-mixin)
* [Extend?](0.2.7-usage-extend)
* [Context?](0.2.7-usage-context)
* [Module?](0.2.7-usage-module)

## Definitions

### Types

* [TData](0.2.7-types-TData)
* [TCallback](0.2.7-types-TCallback)
* [TSelector](0.2.7-types-TSelector)
* [TInjector](0.2.7-elements-Prototype#tinjector)

### Interfaces

* [IAttributes](0.2.7-interfaces-IAttributes)
* [IContext](0.2.7-interfaces-IContext)

### Map

* [Templates](0.2.7-Templates)
    * [._jsContentRequire](0.2.7-Templates#_jsContentRequire) \[Node.js\]
    * [.includeString](0.2.7-Templates#includeString) \[Node.js\]
    * [.include](0.2.7-Templates#include) \[Node.js\]
    * [.includeSync](0.2.7-Templates#includeSync) \[Node.js\]
    * [.asSync](0.2.7-Templates#assync)
    * [.asAsync](0.2.7-Templates#asasync)
    * [.isSync](0.2.7-Templates#issync)
    * [.isAsync](0.2.7-Templates#isasync)
    * [.dataRender](0.2.7-Templates#datarender)
    * [.wrapMethod](0.2.7-Templates#wrapmethod)
    * [.mixin](0.2.7-Templates#mixin)
    * [.with](0.2.7-Templates#with)
    * [._stringTemplate](0.2.7-Templates#_stringTemplate)
    * [Prototype](0.2.7-elements-Prototype)
		* [._parent](0.2.7-elements-Prototype#_parent)
		* [._arguments](0.2.7-elements-Prototype#_arguments)
		* [.returner](0.2.7-elements-Prototype#returner)
		* [.constructor](0.2.7-elements-Prototype#constructor)
		* [.extend](0.2.7-elements-Prototype#extend)
	* [Content](0.2.7-elements-Content) > [Prototype](0.2.7-elements-Prototype)
		* [._content](0.2.7-elements-Content#_content)
		* [.prepend](0.2.7-elements-Content#prepend)
		* [.content](0.2.7-elements-Content#content)
		* [.append](0.2.7-elements-Content#append)
		* [._context](0.2.7-elements-Content#_context)
		* [.context](0.2.7-elements-Content#context)
		* [.render](0.2.7-elements-Content#render)
		* [._render](0.2.7-elements-Content#_render)
	* [content](0.2.7-content) > [Content](0.2.7-elements-Content)
	* [Tag](0.2.7-elements-Tag) > [Content](0.2.7-elements-Content)
		* [._name](0.2.7-elements-Tag#_name)
		* [.name](0.2.7-elements-Tag#name)
		* [._attributes](0.2.7-elements-Tag#_attributes)
		* [.attributes](0.2.7-elements-Tag#attributes)
		* [.renderAttributes](0.2.7-elements-Tag#renderattributes)
		* [.selector](0.2.7-elements-Tag#selector)
	* [Single](0.2.7-elements-Single) > [Tag](0.2.7-elements-Tag)
    	* [._quotesLeft](0.2.7-elements-Single#_quotesleft)
    	* [._quotesRight](0.2.7-elements-Single#_quotesright)
	* [singles](0.2.7-singles) > [Single](0.2.7-elements-Single)
	* [Double](0.2.7-elements-Double) > [Tag](0.2.7-elements-Tag)
    	* [._quotesOpenLeft](0.2.7-elements-Double#_quotesopenleft)
    	* [._quotesOpenRight](0.2.7-elements-Double#_quotesopenright)
    	* [._quotesCloseLeft](0.2.7-elements-Double#_quotescloseleft)
    	* [._quotesCloseRight](0.2.7-elements-Double#_quotescloseright)
	* [doubles](0.2.7-doubles) > [Double](0.2.7-elements-Double)
	* [Doctype](0.2.7-elements-Doctype) > [Tag](0.2.7-elements-Tag)
    	* [._name](0.2.7-elements-Doctype#_name)
    	* [._quotesLeft](0.2.7-elements-Doctype#_quotesleft)
    	* [._quotesRight](0.2.7-elements-Doctype#_quotesright)
	* [doctypes](0.2.7-doctypes) > [Doctype](0.2.7-elements-Doctype)
	* [Module](0.2.7-elements-Module) > [Content](0.2.7-elements-Content)