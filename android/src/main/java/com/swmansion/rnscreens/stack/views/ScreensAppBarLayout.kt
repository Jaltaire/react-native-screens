package com.swmansion.rnscreens.stack.views

import android.content.Context
import androidx.coordinatorlayout.widget.CoordinatorLayout
import androidx.core.view.children
import com.facebook.react.uimanager.PointerEvents
import com.facebook.react.uimanager.ReactPointerEventsView
import com.google.android.material.appbar.AppBarLayout
import com.swmansion.rnscreens.CustomToolbar

internal class ScreensAppBarLayout(
    context: Context,
) : AppBarLayout(context),
    ReactPointerEventsView {
    private val isPassingTouchesThroughBackground: Boolean
        get() = children.any { it is CustomToolbar && it.config.isPassingTouchesThroughBackground }

    override val pointerEvents: PointerEvents
        get() = if (isPassingTouchesThroughBackground) PointerEvents.BOX_NONE else PointerEvents.AUTO

    override fun getBehavior(): CoordinatorLayout.Behavior<AppBarLayout> =
        Behavior().apply {
            setDragCallback(
                object : Behavior.DragCallback() {
                    override fun canDrag(appBarLayout: AppBarLayout): Boolean = !isPassingTouchesThroughBackground
                },
            )
        }
}
