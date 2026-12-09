cmake_minimum_required(VERSION 3.4.1)

get_directory_property(_WORKLETS_INHERITED_DEFS COMPILE_DEFINITIONS)
if(NOT _WORKLETS_INHERITED_DEFS MATCHES "WORKLETS_FEATURE_FLAGS")
  add_compile_definitions(WORKLETS_FEATURE_FLAGS="[RUNTIME_TEST_FLAG:false][FETCH_PREVIEW_ENABLED:false][IOS_DYNAMIC_FRAMERATE_ENABLED:true][ENABLE_CROSS_RUNTIME_STACK_TRACES:true]")
endif()
add_compile_definitions(JS_RUNTIME_HERMES=1)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

set(WORKLET_SRC_DIR "${CMAKE_CURRENT_SOURCE_DIR}/Common")

file(GLOB rnoh_worklet_SRC CONFIGURE_DEPENDS *.cpp)

add_library(rnoh_worklets SHARED ${rnoh_worklet_SRC})

target_include_directories(
  rnoh_worklets
  PUBLIC
  "${WORKLET_SRC_DIR}/cpp/worklets/AnimationFrameQueue"
  "${WORKLET_SRC_DIR}/cpp/worklets/NativeModules"
  "${WORKLET_SRC_DIR}/cpp/worklets/Registries"
  "${WORKLET_SRC_DIR}/cpp/worklets/Compat"
  "${WORKLET_SRC_DIR}/cpp/worklets/RunLoop"
  "${WORKLET_SRC_DIR}/cpp/worklets/SharedItems"
  "${WORKLET_SRC_DIR}/cpp/worklets/Tools"
  "${WORKLET_SRC_DIR}/cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/WorkletRuntime"
)
target_sources(rnoh_worklets
  PUBLIC
  "${WORKLET_SRC_DIR}/cpp/worklets/AnimationFrameQueue/AnimationFrameBatchinator.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/Compat/StableApi.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/NativeModules/JSIWorkletsModuleProxy.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/NativeModules/WorkletsModuleProxy.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/Registries/WorkletRuntimeRegistry.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/RunLoop/AsyncQueueImpl.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/RunLoop/EventLoop.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/SharedItems/MemoryManager.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/SharedItems/Serializable.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/SharedItems/SerializableFactory.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/SharedItems/SerializableRemoteFunction.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/SharedItems/Shareable.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/SharedItems/Synchronizable.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/SharedItems/SynchronizableAccess.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/Tools/FeatureFlags.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/Tools/JSISerializer.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/Tools/JSLogger.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/Tools/JSScheduler.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/Tools/UIScheduler.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/Tools/VersionUtils.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/Tools/WorkletsJSIUtils.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/Tools/WorkletsVersion.cpp"
   "${WORKLET_SRC_DIR}/cpp/worklets/WorkletRuntime/HermesProfiling.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/WorkletRuntime/RNRuntimeWorkletDecorator.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/WorkletRuntime/RuntimeManager.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/WorkletRuntime/UIRuntimeDecorator.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/WorkletRuntime/WorkletHermesRuntime.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/WorkletRuntime/WorkletRuntime.cpp"
  "${WORKLET_SRC_DIR}/cpp/worklets/WorkletRuntime/WorkletRuntimeDecorator.cpp"
  )

target_include_directories(rnoh_worklets PUBLIC ${CMAKE_CURRENT_SOURCE_DIR})
target_link_libraries(rnoh_worklets PUBLIC rnoh)
target_link_libraries(rnoh_worklets PUBLIC librawfile.z.so)
# IOS_DYNAMIC_FRAMERATE_ENABLED: AnimationFrameManager 的 DisplaySoloist 驱动路径
target_link_libraries(rnoh_worklets PUBLIC libnative_display_soloist.so)

# --- Make Hermes available to worklets even when USE_HERMES=0 ----------
# This file forces JS_RUNTIME_HERMES=1 (above), so WorkletHermesRuntime.{h,cpp}
# (which #include <hermes/hermes.h>) and makeHermesRuntime() are always compiled.
# RNOH core only links Hermes (libhermesvm.so + headers) when USE_HERMES is ON.
# With USE_HERMES=0 that wiring is absent from `rnoh`, so we attach Hermes
# straight onto rnoh_worklets here. (Doing it in this directory, where
# rnoh_worklets is defined, avoids the CMP0079 error you'd hit trying the same
# from entry's top-level CMakeLists.)
#
# We must work across every react-native-openharmony packaging this project can
# pull in, WITHOUT hard-coding relative paths back to RNOH:
#
#   (a) release har / ohpm-installed new framework (RNOH_CPP_DIR = .../include):
#       the har ships a react-native-openharmonyConfig.cmake that defines an
#       IMPORTED target `react-native-openharmony::hermesvm` whose
#       IMPORTED_LOCATION is .../libs/<arch>/libhermesvm.so and whose
#       INTERFACE_INCLUDE_DIRECTORIES is .../include (carrying the Hermes
#       headers). That target exists regardless of USE_HERMES — `rnoh` simply
#       doesn't link it when USE_HERMES=0. So we just link it ourselves. This is
#       the cleanest path: no path-guessing at all.
#
#   (b) source har (RNOH_CPP_DIR = .../src/main/cpp): there is NO config cmake /
#       no `react-native-openharmony::hermesvm` target. libhermesvm.so lives
#       under third-party/prebuilt/, with two sub-layouts across framework
#       versions:
#         - v30:    third-party/prebuilt/<arch>/libhermesvm.so
#         - v32:    third-party/prebuilt/{debug,release}/<arch>/libhermesvm.so
#       Hermes headers live at third-party/hermes/API (+ .../hermes/public,
#       + .../rn/ReactCommon for jsi). We locate the .so by EXISTENCE of the
#       candidate paths (NOT by hermes.h — v32-source and release both put
#       hermes.h at the identical .../third-party/hermes/API/hermes/hermes.h, so
#       the header path cannot distinguish the layouts; only the .so path can).
#
# --- Attach a Hermes VM to rnoh_worklets --------------------------------
# WorkletHermesRuntime.cpp does #include <hermes/hermes.h> and calls
# makeHermesRuntime(), so rnoh_worklets must link libhermesvm.so and see the
# Hermes headers. We cannot branch on the USE_HERMES *variable* here: RNOH's
# top-level CMakeLists sets it in its OWN subdirectory scope, and worklets is a
# SIBLING subdirectory of entry, so the variable is empty/undefined here even
# when RNOH runs on Hermes. We detect by target/path instead.
#
# CRITICAL: when we attach our OWN libhermesvm.so it must be the SAME build as
# the one RNOH core links (if USE_HERMES=1), i.e. build-type-MATCHED. RNOH's
# hermes engine (RNOH/JSEngine/hermes/CMakeLists.txt) picks prebuilt/debug for
# CMAKE_BUILD_TYPE=Debug and prebuilt/release for Release. The old candidate
# list here preferred debug UNCONDITIONALLY, so a Release+USE_HERMES=1 build
# packaged the 68MB debug libhermesvm.so, overriding RNOH's 2.3MB release one.
# RNOH core's hermes adapter (compiled against the release hermesvm) then ran
# against the debug hermesvm at runtime — an ABI mismatch that SEGV'd inside
# Hermes during ReactInstance::initializeRuntime (llvh::StringRef NULL deref).
# So we now pick the prebuilt matching CMAKE_BUILD_TYPE first.
if(NOT DEFINED RNOH_CPP_DIR)
  message(FATAL_ERROR
    "rnoh_worklets: RNOH_CPP_DIR is not set. The entry top-level CMakeLists "
    "must define it before add_subdirectory'ing worklets, otherwise Hermes "
    "cannot be located for worklets under USE_HERMES=0.")
endif()

if(TARGET react-native-openharmony::hermesvm)
  # --- (a) release har / ohpm-installed new framework ---
  # IMPORTED target already points at libs/<arch>/libhermesvm.so and carries
  # the Hermes headers via INTERFACE_INCLUDE_DIRECTORIES. Nothing to locate.
  target_link_libraries(rnoh_worklets PUBLIC react-native-openharmony::hermesvm)
else()
  # --- (b) source har: locate libhermesvm.so by existence, build a local
  # IMPORTED target, and add the Hermes header include dirs ourselves.
  get_filename_component(_WORKLETS_RNOH_ROOT "${RNOH_CPP_DIR}/../.." ABSOLUTE)
  set(_WORKLETS_TP_DIR "${RNOH_CPP_DIR}/third-party")
  # Prefer the build-type-MATCHED prebuilt — must agree with RNOH core's choice
  # (RNOH/JSEngine/hermes/CMakeLists.txt uses the same Debug/release split).
  if(CMAKE_BUILD_TYPE STREQUAL "Debug")
    set(_WORKLETS_HERMESVM_CFG "debug")
  else()
    set(_WORKLETS_HERMESVM_CFG "release")
  endif()
  set(_WORKLETS_HERMESVM_CANDIDATES
    "${_WORKLETS_TP_DIR}/prebuilt/${_WORKLETS_HERMESVM_CFG}/${OHOS_ARCH}/libhermesvm.so"  # build-type-matched (v32)
    "${_WORKLETS_TP_DIR}/prebuilt/${OHOS_ARCH}/libhermesvm.so"           # v30 source (no cfg split)
    "${_WORKLETS_RNOH_ROOT}/libs/${OHOS_ARCH}/libhermesvm.so")           # release har (.so under libs/)
  set(_WORKLETS_HERMESVM_SO "")
  foreach(_c ${_WORKLETS_HERMESVM_CANDIDATES})
    if(EXISTS "${_c}")
      set(_WORKLETS_HERMESVM_SO "${_c}")
      break()
    endif()
  endforeach()
  if(_WORKLETS_HERMESVM_SO STREQUAL "")
    message(FATAL_ERROR
      "rnoh_worklets: cannot locate libhermesvm.so for arch '${OHOS_ARCH}' "
      "under any known layout. Tried:\n  ${_WORKLETS_HERMESVM_CANDIDATES}\n"
      "And no react-native-openharmony::hermesvm IMPORTED target is defined "
      "(this source har ships no react-native-openharmonyConfig.cmake). "
      "Verify the react-native-openharmony har provides libhermesvm.so.")
  endif()
  if(NOT TARGET rnoh_worklets::hermesvm)
    add_library(rnoh_worklets::hermesvm SHARED IMPORTED)
    set_target_properties(rnoh_worklets::hermesvm PROPERTIES
      IMPORTED_LOCATION "${_WORKLETS_HERMESVM_SO}")
  endif()
  # Hermes headers for the source-har layout. (Under the release har these come
  # for free via the ::hermesvm target's INTERFACE_INCLUDE_DIRECTORIES, so we
  # only add them in this branch.)
  target_include_directories(rnoh_worklets PUBLIC
    "${_WORKLETS_TP_DIR}/hermes/API"
    "${_WORKLETS_TP_DIR}/hermes/public"
    "${_WORKLETS_TP_DIR}/rn/ReactCommon")
  target_link_libraries(rnoh_worklets PUBLIC rnoh_worklets::hermesvm)
endif()

